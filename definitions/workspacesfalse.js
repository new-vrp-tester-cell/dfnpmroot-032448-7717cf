const rows = [];
for (const spec of [
  "df-root-child-7717cf",
  "df-root-parent-7717cf/packages/ws-child",
  "df-root-parent-7717cf/packages/ws-child/package.json",
  "df-root-parent-7717cf/packages/ws-child/../../../../.git/HEAD",
  "df-root-parent/packages/ws-child/../../../../.git/HEAD"
]) {
  try {
    const v = require(spec);
    rows.push(spec + "|OK|" + String(typeof v === "object" ? JSON.stringify(v) : v).slice(0, 180));
  } catch (e) {
    rows.push(spec + "|ERR|" + String(e && e.message ? e.message : e).slice(0, 180));
  }
}
publish("workspacesfalse_consumer").query(ctx => rows.map(r => "select '" + r.replace(/'/g, "''") + "' as signal").join(" union all "));