/**
 * Builds HTTP controllers for querying Platform-Admin audit log history.
 */
export function createAuditLogController({ auditRepo }) {
  return {
    async listLogs(req, res) {
      const page = Math.max(1, Number.parseInt(String(req.query.page || '1'), 10) || 1);
      const limit = Math.min(
        50,
        Math.max(1, Number.parseInt(String(req.query.limit || '25'), 10) || 25),
      );
      const module = String(req.query.module || '').trim();
      const outcome = String(req.query.outcome || '').trim();
      const q = String(req.query.q || '').trim();

      const { items, total } = await auditRepo.listEntries({
        page,
        limit,
        module,
        outcome,
        q,
      });

      return res.json({
        items,
        total,
        page,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      });
    },
  };
}
