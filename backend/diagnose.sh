
RED='\033[0;31m'; GREEN='\033[0;32m'; YELLOW='\033[1;33m'; CYAN='\033[0;36m'; NC='\033[0m'
ok()   { echo -e "${GREEN}  ✅  $*${NC}"; }
fail() { echo -e "${RED}  ❌  $*${NC}"; }
warn() { echo -e "${YELLOW}  ⚠️   $*${NC}"; }
step() { echo -e "\n${CYAN}━━━ $* ━━━${NC}"; }

step "1. Java"
java -version 2>&1 | head -1 && ok "Java found" || fail "Java missing"

step "2. Maven"
if command -v mvn &>/dev/null; then
  ok "mvn: $(mvn -version 2>&1 | head -1)"
  MVN="mvn"
elif [ -f "./mvnw" ]; then
  ok "Maven wrapper ./mvnw found"
  MVN="./mvnw"
else
  fail "Maven not found – install it or add ./mvnw wrapper"
  MVN=""
fi

step "3. SQL Server (port 1433)"
timeout 2 bash -c 'cat < /dev/null > /dev/tcp/localhost/1433' 2>/dev/null \
  && ok "SQL Server is reachable on port 1433" \
  || fail "SQL Server NOT reachable on port 1433 — see fixes below"

step "4. Spring Boot (port 8080)"
timeout 2 bash -c 'cat < /dev/null > /dev/tcp/localhost/8080' 2>/dev/null \
  && ok "Something is already running on port 8080" \
  || fail "Nothing on port 8080 — backend is not running"

step "5. application.properties"
PROPS="src/main/resources/application.properties"
[ -f "$PROPS" ] && ok "Found $PROPS" || fail "Not found: $PROPS"
[ -f "pom.xml" ] && ok "pom.xml found" || fail "pom.xml not found – wrong directory?"

echo -e "\n${CYAN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${CYAN}  FIXES${NC}"
echo -e "${CYAN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
echo "  Most likely cause: SQL Server is not running, so Spring Boot"
echo "  crashes at startup before it ever opens port 8080."
echo ""
echo "  ── Windows (run in PowerShell as Administrator) ──"
echo "  Start-Service MSSQLSERVER"
echo "  # or if named instance (e.g. SQLEXPRESS):"
echo "  Start-Service 'MSSQL\$SQLEXPRESS'"
echo ""
echo "  ── Then start Spring Boot ──"
echo "  $MVN spring-boot:run"
echo ""
echo "  ── Verify it's up ──"
echo "  curl http://localhost:8080/api/attendance"
echo ""