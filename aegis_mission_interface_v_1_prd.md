# Aegis Mission Interface v1 — PRD

## 1. Produktnavn
**Arbeidstittel:** Aegis Mission Interface v1  
**Plattformkontekst:** Kjører på toppen av Aegis Kernel  
**MVP-domene:** AegisCode-first technical mission room

---

## 2. Produktvisjon
Aegis Mission Interface skal være et **adaptive mission interface** for komplekse tekniske oppgaver.

Produktet skal ikke primært være en bedre chat-agent. Det skal være et system som oversetter menneskelig intensjon, risiko, artefaktstatus og autonominivå til en arbeidsflate som gjør problemløsning:
- synlig
- styrbar
- reversibel
- verifiserbar
- trygg

Mission Interface er opplevelseslaget over Aegis Kernel. Kernel håndterer orkestrering, policy, artifacts, replay, verification, trust og risk. Mission Interface håndterer hvordan brukeren ser, styrer og godkjenner dette.

---

## 3. Problem
Dagens AI-arbeidsflater feiler ofte på komplekst arbeid fordi:
- chat blir hovedlager for prosess og beslutninger
- plan, risiko og evidens er for lite eksplisitt
- artefakter blir sekundære i stedet for primære
- brukeren mister oversikt når autonomien øker
- godkjenning og simulering kommer for sent i flyten

For tekniske oppdrag er dette spesielt problematisk. Feil problemramming tidlig, uklare beslutningsgrenser og svak kobling mellom forslag og verifisering gir lav tillit og høy friksjon.

---

## 4. Mål
### 4.1 Primært mål
Gjøre komplekse tekniske oppdrag om til en **mission room-opplevelse** der bruker og system samstyrer eksplisitte artefakter gjennom en tydelig commit boundary.

### 4.2 Produktmål for v1
v1 skal gjøre det mulig å:
- eksternalisere mål, constraints og suksesskriterier tidlig
- materialisere plan, repo-forståelse, patch og validering som levende artefakter
- simulere og vurdere før commit
- gjøre approvals eksplisitte og bundle-bundne
- bevare kontroll selv når agenten gjør mer arbeid

### 4.3 Ikke-mål i v1
v1 skal ikke:
- være universell for alle typer kunnskapsarbeid
- være full multi-domain arbeidsflate
- kjøre full Dream Mode som live styringsmekanisme
- gjøre høyrisiko computer-use eller brede runtime-remediations som standard
- prioritere visuell polish over operativ klarhet

---

## 5. Målgruppe
### 5.1 Primær målgruppe
- seniorutviklere
- tech leads
- staff/principal engineers
- produktnære tekniske gründere

### 5.2 Sekundær målgruppe
- engineering managers med høy teknisk deltakelse
- plattformingeniører
- AI-native byggere som vil ha kontroll, ikke bare output

### 5.3 Målgruppens kjennetegn
Brukeren har typisk:
- høy ambisjon
- høy kognitiv belastning
- moderat til høyt kontrollbehov
- lav toleranse for tåke, skjult logikk og falsk trygghet

Brukeren ønsker:
- fart uten å miste kontroll
- tydelighet uten dashboard-overload
- artefakter de kan eie og redigere
- synlig progresjon fra draft til verifisert beslutning

---

## 6. Kjernesløyfe
Den grunnleggende løkken i produktet er:

**Frame → Map → Plan → Simulate → Verify → Approve → Commit → Review**

### 6.1 Frame
Brukeren definerer mål, constraints, risikorammer og ønsket autonomi.

### 6.2 Map
Systemet bygger første operative forståelse: repo-kontekst, relevante filer, risikoflater, avhengigheter og foreslått arbeidsflate.

### 6.3 Plan
Systemet materialiserer en plan som eksplisitt viser foreslått endring, evidensgrunnlag, valideringsplan og rollback-strategi.

### 6.4 Simulate
Systemet viser forventet effekt, antakelser, usikkerhet og alternative handlingsbaner før muterende commit.

### 6.5 Verify
Systemet knytter forslag til eksplisitte verifikasjonssteg og viser dekningsgrad og residual risk.

### 6.6 Approve
Brukeren godkjenner mot en konkret bundle-versjon når risk/trust-policy krever det.

### 6.7 Commit
Systemet utfører innenfor eksplisitte grenser, med reversibilitet og artefaktspor.

### 6.8 Review
Utfallet oppsummeres mot mål, evidens, risk, minimality og neste steg.

---

## 7. Produktarkitektur
### 7.1 Todelt modell
**Aegis Kernel**
- orchestrator
- policy
- artifacts
- replay
- verification
- review
- trust
- risk
- status_bundle

**Aegis Mission Interface**
- mission intake
- workspace compiler
- artifact studio
- rails
- approval UX
- simulation UX
- replay/postmortem UX

### 7.2 Kjerneprinsipp
`status_bundle` er operativ sannhet.  
`workspace_schema` er visuell og interaksjonell sannhet.

---

## 8. Objektmodell
Mission Interface v1 bygger videre på eksisterende Aegis-objekter og legger til tre nye toppobjekter.

### 8.1 Eksisterende kanoniske objekter
- Task
- Run
- Plan
- StatusBundle
- VerificationResult
- ReviewResult
- ReplayManifest
- ApprovalDecision
- Patch
- RepoMap

### 8.2 Nye objekter
#### 8.2.1 Mission
Beskriver brukerens hensikt og rammer.

**Felt:**
- mission_id
- title
- objective
- constraints
- non_goals
- success_criteria
- risk_class
- budget
- preferred_autonomy
- stakeholder_mode
- artifact_preferences

#### 8.2.2 WorkspaceSchema
Beskriver hvilken arbeidsflate som skal rendres akkurat nå.

**Felt:**
- workspace_schema_id
- workspace_type
- layout_regions
- primary_artifacts
- visible_agents
- visible_rails
- action_palette
- approval_policy
- simulation_policy
- disclosure_level
- current_mode
- commit_boundary_state

#### 8.2.3 AgentCard
Beskriver synlige agentroller i brukerflaten.

**Felt:**
- agent_id
- role
- mandate
- inputs
- outputs
- uncertainty
- blocker_state
- recommendation_state
- next_owner

---

## 9. Workspace Compiler
### 9.1 Formål
Workspace Compiler oversetter:
- mission
- task type
- risk class
- artifact state
- autonomy level
- verification state
- user preference

Til:
- workspace schema
- layout
- hvilke artefakter som er primære
- hvilke rails som er synlige
- hvilke handlinger som er tillatt
- om approval/simulation er påkrevd

### 9.2 Designregel
Arbeidsflaten skal **kompileres**, ikke bare konfigureres manuelt.

### 9.3 V1-arbeidsflater
V1 støtter tre hovedtyper:

#### A. Intake Room
For målsetting, risikoavklaring og oppdragsramming.

#### B. Technical Mission Room
For repo-forståelse, plan, diff, validation og review.

#### C. Replay / Postmortem Room
For tidslinje, artifacts, bundle-historikk og læring.

### 9.4 Kompileringsregler i v1
- lav kompleksitet + lav risiko → kompakt arbeidsflate
- middels kompleksitet → delt visning med artefakter og prosess
- høy kompleksitet → full mission room med rails
- høy risiko eller lav confidence → approval-trinn og trust-rail ekspanderes
- høy usikkerhet → simuleringskort og alternativer vises før commit

---

## 10. Skjermmodell
### 10.1 Skjerm 1 — Mission Intake
**Formål:** Fange oppdraget riktig før systemet gjør arbeid.

**Innhold:**
- mål
- constraints
- what must not happen
- ønsket autonomi
- suksesskriterier
- sensitivitet/risiko
- ønskede artefakter

**Output:**
- Mission
- Task
- første StatusBundle
- første WorkspaceSchema

### 10.2 Skjerm 2 — Technical Mission Room
**Formål:** Hovedarbeidsflate for AegisCode-first oppgaver.

**Venstre kolonne:**
- prosessbane
- stegstatus
- blokkeringer
- bundle state

**Midtflate:**
- artefaktstudio
- repo map
- plan
- diff
- validation-resultater
- review-sammendrag

**Høyre side:**
- Why Rail
- Trust Rail
- Memory Rail

**Bunnlinje / action bar:**
- Draft
- Simulate
- Verify
- Approve
- Commit
- Rollback

### 10.3 Skjerm 3 — Approval & Simulation View
**Formål:** Gjøre beslutning før handling eksplisitt.

**Innhold:**
- foreslått handling
- forventet effekt
- antakelser
- verifisert vs uverifisert
- residual risk
- rollback-plan
- bundle-versjon for approval

### 10.4 Skjerm 4 — Replay / Postmortem View
**Formål:** Gjøre runs revisjonsvennlige og læringsbare.

**Innhold:**
- event timeline
- artifact lineage
- status_bundle timeline
- plan vs utfall
- verification gaps
- failure-to-asset anbefalinger

---

## 11. Rails
Tre rails er permanente designprimitiver i v1.

### 11.1 Why Rail
Svar på:
- hva skjer nå
- hvorfor foreslås dette
- forventet effekt
- alternativ bane
- viktigste usikkerhet

### 11.2 Trust Rail
Svar på:
- risk class
- evidence quality
- coverage status
- approval state
- policy flags
- residual risk
- hva som faktisk er verifisert

### 11.3 Memory Rail
Svar på:
- hva systemet husker nå
- hva som er pinnet
- hva som er lært fra runnen
- hva som kan glemmes eller slettes

---

## 12. Agentmodell
Agentene skal være synlige bare når synlighet gir operativ verdi.

### 12.1 Synlige roller i v1
- **Orchestrator** — eier flyt og state
- **Researcher/Mapper** — eier kontekst og repo-forståelse
- **Planner** — eier forslag til plan og validering
- **Builder** — eier patch/diff-forslag
- **Critic/Reviewer** — eier hull, alternativer og minimality
- **Safety/Policy** — eier grenser, approval og risikoflagg
- **Memory** — eier kontinuitet og historikk

### 12.2 Regler
Hver synlig agent må vise:
- mandat
- input
- output
- usikkerhet
- om den blokkerer, anbefaler eller er ferdig
- hvem som eier neste steg

Ingen agentpersonlighet, avatar-teater eller kosmetisk confidence som ikke er operativt nyttig.

---

## 13. Interaksjonsregler
### 13.1 Chat er hjelpestrøm, ikke sannhetslager
Alt viktig skal materialiseres som artefakt eller eksplisitt objekt.

### 13.2 Ingen mutasjon uten commit boundary
Alle muterende handlinger går gjennom:
**Draft → Simulate → Verify → Approve → Commit**

### 13.3 Ingen approval uten bundle-versjon
Alle approvals må være bundet til en spesifikk `status_bundle`-versjon.

### 13.4 Progressive disclosure som default
Kompleksitet foldes inn som standard og åpnes ved behov.

### 13.5 Direkte manipulering av artefakter
Brukeren skal kunne:
- redigere plan
- kommentere diff
- låse felter
- forgrene artefakter
- sende artefakter tilbake til systemet

### 13.6 Tydelig evidensskille
Systemet skal skille mellom:
- observert
- inferert
- antatt
- verifisert

### 13.7 Reversibilitet først
Alle ikke-trivielle handlinger må vise rollback-beredskap før commit.

### 13.8 Minne skal være synlig og styrbart
Langtidslagring av sensitivt innhold skal ikke være default i v1.

---

## 14. MVP-scope
### 14.1 In scope
- AegisCode-first technical mission room
- mission intake
- workspace compiler v1
- status bundle–drevet arbeidsflate
- artifact-first opplevelse
- why/trust/memory rails
- approval & simulation view
- replay/postmortem view light
- støtte for bugfix, build repair og små avgrensede kodeoppgaver

### 14.2 Out of scope
- full generisk Intent OS på tvers av alle domener
- AegisControl live-first arbeidsflate
- bred multi-agent konfigurerbarhet
- full Dream Mode live-integrasjon
- federation i live beslutningsløp
- full dashboard/approval-console som egen separat suite
- stor visuell designinvestering før operativ modell er validert

---

## 15. Avhengigheter
### 15.1 Må finnes i Kernel
- status_bundle
- orchestrator state machine
- policy gate
- artifact service
- replay manifest
- trust/risk light
- review light
- AegisCode domain loop

### 15.2 Nye komponenter som må bygges
- WorkspaceSchema schema
- Mission schema
- AgentCard schema
- Workspace Compiler service
- Mission Intake UI
- Technical Mission Room UI
- Rails UI primitives
- Approval/Simulation UX layer

---

## 16. Primære brukerreiser
### 16.1 Bugfix mission
1. Bruker beskriver problemet og constraints
2. Systemet genererer mission + initial bundle
3. Workspace Compiler rendrer technical mission room
4. Systemet viser repo map, plan og validation plan
5. Brukeren justerer plan eller godtar draft
6. Systemet simulerer og viser risk/trust
7. Brukeren godkjenner ved behov
8. Systemet committer patch og kjører targeted validation
9. Resultatet oppsummeres i review og replay

### 16.2 Build repair mission
Samme struktur, men med sterkere fokus på:
- build-feil som primærsignal
- relevante commands
- impacted surfaces
- minimal patch og type/lint/build-verifisering

### 16.3 Postmortem / inspection
1. Bruker åpner tidligere run
2. Replay/postmortem room lastes
3. Systemet viser timeline, decisions, artifacts og gaps
4. Bruker markerer læring eller backlog-asset

---

## 17. Eval-metrics
Mission Interface må evalueres som samarbeidssystem, ikke bare outputmaskin.

### 17.1 Primære metrics
- Time to first aligned plan
- Reframe rate before first execution
- Artifact edit rate before commit
- Intervention success rate
- Dream/simulate-to-commit conversion
- Approval friction vs safety yield
- Rollback/undo rate after commit
- Trust calibration score
- Ownership score
- Memory correction rate

### 17.2 Kernel-koblede metrics
- verified success rate
- false green rate
- regression-free success rate
- validation coverage adequacy
- replay completeness
- partial vs success precision

### 17.3 UX-kvalitetsindikatorer
- brukerens opplevde kontroll
- opplevd klarhet i hvorfor systemet gjør noe
- opplevd trygghet ved høy autonomi
- hvor ofte rails faktisk brukes
- om arbeidsflaten oppleves som hjelp eller støy

---

## 18. Suksesskriterier for v1
v1 er vellykket hvis det kan demonstreres at:
- brukere raskere når en plan de opplever som riktig
- viktige beslutninger flyttes ut av chat og inn i artefakter
- approvals oppleves tydeligere og mindre tilfeldige
- brukere føler mer kontroll uten å miste fart
- AegisCode-loopen blir lettere å forstå, styre og stole på

---

## 19. Hovedrisikoer
### 19.1 UX-overload
For mange synlige kontrollflater kan skape cockpit-støy.

**Tiltak:** progressive disclosure, få faste mønstre, foldet default.

### 19.2 Agent-teater
Synlige agentroller kan bli kosmetikk i stedet for operativ verdi.

**Tiltak:** vis bare mandat, input, output, usikkerhet og blocker state.

### 19.3 Falsk trygghet i simulasjon
Simulation kan oppfattes som sannhet i stedet for hypotese.

**Tiltak:** eksplisitt antakelsesvisning og tydelig markering av verifisert vs inferert.

### 19.4 For tung v1
Mission Interface kan bli for ambisiøst hvis alt skal bygges samtidig.

**Tiltak:** start med AegisCode-first, tre skjermtyper, få objektutvidelser.

### 19.5 Frakobling mellom UI og kernel
Hvis UI ikke styres av faktiske bundle/policy/trust-data, mister systemet integritet.

**Tiltak:** schema-drevet rendering og bundle-bound actions.

---

## 20. Åpne beslutninger
- Skal `Mission` opprettes som eget kanonisk objekt eller utvidelse av `Task`?
- Skal `WorkspaceSchema` persisteres per state transition eller bare genereres on demand?
- Hvilket minimum av direkte artefaktredigering må med i v1?
- Skal simulation være eget artifact eller del av `Plan`/`ReviewResult`?
- Hvor mye av rails skal være alltid synlig vs kontekstuelt?

---

## 21. Anbefalt implementeringsrekkefølge
### Fase 1
- Mission schema
- WorkspaceSchema schema
- AgentCard schema
- ADR: Workspace Compiler as First-Class Experience Primitive

### Fase 2
- Mission Intake
- Technical Mission Room shell
- Why Rail
- bundle-driven action bar

### Fase 3
- Trust Rail
- Approval/Simulation view
- artifact editing loop

### Fase 4
- Memory Rail
- Replay/Postmortem view light
- eval instrumentation

---

## 22. MVP-beslutning
Den riktige første kilen er:

**Research/Map → Plan → Patch/Artifact → Verify → Review**

Ikke fordi dette er hele fremtiden, men fordi det er den smaleste ruten til å bevise at Aegis kan være mer enn en agent: en arbeidsflate for menneskelig intensjon som gjør teknisk arbeid synlig, styrbart og trygt.

