# Mission Interface Binding

PS-7 binds the Mission Interface structure to artifact-backed room data.

Current state:
- UI consumes a stable MissionRoom payload shape
- Platform API can load latest run artifact data from disk
- UI still uses a local adapter layer to preserve low-blast-radius development

Next step:
- swap local adapter to live HTTP fetch from platform-api
- bind action bar to actual kernel transitions
- add Approval / Simulation room with bundle version awareness