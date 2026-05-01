import { mockMissionRoomData } from './mockMissionRoomData';

export interface MissionRoomPayload {
  run_id: string | null;
  bundle: any;
  plan: any;
  validation_result: any;
  replay_manifest: any;
  artifact_index: any;
}

export async function loadMissionRoomData(): Promise<MissionRoomPayload> {
  // PS-7 note:
  // In this repo state, the UI is prepared for live data binding,
  // but no actual HTTP server is wired yet.
  // This adapter is intentionally structured so PS-8 can swap the source
  // from local mock -> live API fetch without changing screen structure.
  return mockMissionRoomData;
}