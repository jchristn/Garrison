import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import { errorMessage } from '../utils/errors';
import { resourceTip } from '../utils/tips';
import { enumLabel, enumList } from '../utils/enums';
import { loadCallerPermissions } from '../utils/apps';
import { deniedProps, permissionDenied } from '../utils/permissions';
import { Badge } from './StatusBadge';
import Modal from './Modal';
import { PlusIcon, TrashIcon } from './Icons';
import { tip } from './Tooltip';

const PAGE = { pageNumber: 1, pageSize: 1000 };

/**
 * The permissions a role grants, with add and remove for a custom role (UXP2-118). It reads and writes the
 * role-permission mappings (`GET`, `POST`, and `DELETE /role-permissions`); a built-in role lists its permissions read
 * only and points to Clone. Adding a permission needs Update on Role, and the server also refuses one wider than the
 * caller holds. Shown in the role's details and edit dialogs, and on its own after a role is created.
 */
export default function RolePermissionsPanel({ role, onChanged }) {
  const { t } = useTranslation();
  const { apiClient, principal } = useAuth();
  const { tenantId } = useApp();
  const { addToast } = useToast();
  const [maps, setMaps] = useState(null);
  const [permissions, setPermissions] = useState([]);
  const [callerPermissions, setCallerPermissions] = useState(null);
  const [choice, setChoice] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const roleId = role?.id;

  const load = useCallback(async () => {
    if (!apiClient || !roleId) return;
    try {
      const [mapPage, permissionPage] = await Promise.all([apiClient.listRolePermissions(tenantId, { ...PAGE, roleId }), apiClient.listPermissions(tenantId, PAGE)]);
      setMaps(mapPage.items || []);
      setPermissions(permissionPage.items || []);
      setError(null);
    } catch (e) {
      setError(e);
      setMaps([]);
    }
  }, [apiClient, tenantId, roleId]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    let live = true;
    loadCallerPermissions(apiClient, tenantId, principal).then((p) => live && setCallerPermissions(p));
    return () => {
      live = false;
    };
  }, [apiClient, tenantId, principal]);

  if (!role?.id) return null;
  const byId = Object.fromEntries(permissions.map((p) => [p.id, p]));
  const mapped = new Set((maps || []).map((m) => m.permissionId));
  const available = permissions.filter((p) => !mapped.has(p.id) && p.active !== false).sort((a, b) => String(a.name).localeCompare(String(b.name)));
  const editable = !role.isBuiltIn;
  const denied = editable ? permissionDenied(t, callerPermissions, 'Role', 'Update', { resourceId: role.id }) : '';

  const add = async () => {
    if (!choice || denied) return;
    setBusy(true);
    try {
      await apiClient.createRolePermission(tenantId, { roleId: role.id, permissionId: choice });
      addToast({ type: 'success', message: t('roles.permissionsPanel.added', { name: byId[choice]?.name || choice }) });
      setChoice('');
      await load();
      onChanged?.();
    } catch (e) {
      addToast({ type: 'error', message: errorMessage(t, e) });
    } finally {
      setBusy(false);
    }
  };

  const remove = async (map) => {
    if (denied) return;
    setBusy(true);
    try {
      await apiClient.deleteRolePermission(tenantId, map.id);
      addToast({ type: 'success', message: t('roles.permissionsPanel.removed', { name: byId[map.permissionId]?.name || map.permissionId }) });
      await load();
      onChanged?.();
    } catch (e) {
      addToast({ type: 'error', message: errorMessage(t, e) });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="role-permissions" data-testid="role-permissions" aria-labelledby="role-permissions-title">
      <h3 id="role-permissions-title" className="section-title" {...tip(t('tips.roles.permissionsPanel.title'))}>
        {t('roles.permissionsPanel.title')}
      </h3>
      <p className="field-hint">{editable ? t('roles.permissionsPanel.hint') : t('roles.permissionsPanel.builtInHint')}</p>
      {error && <div className="error-banner">{errorMessage(t, error)}</div>}
      {maps === null ? (
        <p className="text-muted">{t('common.generic.loading')}</p>
      ) : maps.length === 0 ? (
        <div className="warning-banner info-banner" data-testid="role-permissions-empty">
          {t('roles.permissionsPanel.empty')}
        </div>
      ) : (
        <div className="table-scroll">
          <table className="data-table compact" data-testid="role-permissions-table">
            <thead>
              <tr>
                <th scope="col" {...tip(resourceTip(t, 'permissions', 'name'))}>{t('resources.permissions.columns.name')}</th>
                <th scope="col" {...tip(resourceTip(t, 'permissions', 'permissionType'))}>{t('resources.permissions.columns.permissionType')}</th>
                <th scope="col" {...tip(resourceTip(t, 'permissions', 'resourceTypes'))}>{t('resources.permissions.columns.resourceTypes')}</th>
                <th scope="col" {...tip(resourceTip(t, 'permissions', 'operationTypes'))}>{t('resources.permissions.columns.operationTypes')}</th>
                {editable && (
                  <th scope="col" className="right" {...tip(t('tips.table.actionsColumn'))}>
                    {t('common.generic.actions')}
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {maps.map((m) => {
                const p = byId[m.permissionId];
                return (
                  <tr key={m.id} data-permission-id={m.permissionId}>
                    <td>{p?.name || <code>{m.permissionId}</code>}</td>
                    <td>{p ? <Badge tone={p.permissionType === 'Deny' ? 'danger' : 'success'} tip={t(`tips.enums.permissionType.${p.permissionType}`, { defaultValue: '' })}>{enumLabel(t, 'permissionType', p.permissionType)}</Badge> : '-'}</td>
                    <td>{p ? enumList(t, 'resourceType', p.resourceTypes) || '-' : '-'}</td>
                    <td>{p ? enumList(t, 'operationType', p.operationTypes) || '-' : '-'}</td>
                    {editable && (
                      <td className="right">
                        <button
                          type="button"
                          className="button-ghost button-sm"
                          onClick={() => remove(m)}
                          disabled={busy || m.isProtected}
                          aria-label={t('roles.permissionsPanel.remove', { name: p?.name || m.permissionId })}
                          data-testid="role-permission-remove"
                          {...deniedProps(denied)}
                          {...tip(denied || t('tips.roles.permissionsPanel.remove'))}
                        >
                          <TrashIcon size={14} />
                        </button>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      {editable && (
        <div className="role-permissions-add">
          <div className="field">
            <label htmlFor="role-permission-choice" {...tip(t('tips.roles.permissionsPanel.choose'))}>
              {t('roles.permissionsPanel.choose')}
            </label>
            <select id="role-permission-choice" value={choice} onChange={(e) => setChoice(e.target.value)} disabled={busy || available.length === 0} data-testid="role-permission-choice" {...tip(t('tips.roles.permissionsPanel.choose'))}>
              <option value="">{available.length === 0 ? t('roles.permissionsPanel.noneLeft') : t('roles.permissionsPanel.choosePlaceholder')}</option>
              {available.map((p) => (
                <option key={p.id} value={p.id}>
                  {t('roles.permissionsPanel.option', { name: p.name, type: enumLabel(t, 'permissionType', p.permissionType), operations: enumList(t, 'operationType', p.operationTypes), resources: enumList(t, 'resourceType', p.resourceTypes) })}
                </option>
              ))}
            </select>
          </div>
          <button type="button" className="button-secondary" onClick={add} disabled={busy || !choice} data-testid="role-permission-add" {...deniedProps(denied)} {...tip(denied || t('tips.roles.permissionsPanel.add'))}>
            <PlusIcon size={14} /> {t('roles.permissionsPanel.add')}
          </button>
        </div>
      )}
    </section>
  );
}

/**
 * The permissions panel on its own in a dialog: opened from a role's row menu, and right after a role is created so a
 * new role does not stay empty (UXP2-118).
 */
export function RolePermissionsModal({ role, onClose, onChanged }) {
  const { t } = useTranslation();
  return (
    <Modal
      open
      onClose={onClose}
      size="large"
      title={t('roles.permissionsPanel.dialogTitle', { name: role?.name || '' })}
      headerMeta={role?.id ? <code className="cell-id">{role.id}</code> : null}
      footer={
        <button type="button" className="button-primary" onClick={onClose} {...tip(t('tips.modal.close'))}>
          {t('common.actions.close')}
        </button>
      }
    >
      <RolePermissionsPanel role={role} onChanged={onChanged} />
    </Modal>
  );
}
