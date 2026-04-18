interface AuditPayload {
  action: string;
  entityType: string;
  entityId: string;
  actorUserId?: string | null;
  metadata?: Record<string, unknown> | null;
}

export async function registerAuditLog(payload: AuditPayload) {
  // Estrutural por enquanto.
  // No bloco de banco, isso será persistido na tabela audit_logs.
  console.info("[AUDIT]", payload);
}