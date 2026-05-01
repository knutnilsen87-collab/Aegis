# Mission Interface Local Run

## Step 1
Run:
- pnpm install
- pnpm --filter @aegis/platform-api build
- pnpm --filter @aegis/mission-interface build

## Step 2
Start API:
- scripts\run-api.ps1

## Step 3
Start UI:
- scripts\run-ui.ps1

## Step 4
Open browser and verify:
- run list visible
- latest mission room loads
- Create Mission from Intake works
- newly created run becomes selectable/current
- Simulate / Verify / Approve / Commit update the room