export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3600" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-360-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.watersafetyoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3600" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Water Safety Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 3600 water collection, treatment and supply operations including site intake, jurisdiction assessment, threshold-breach screening, report publication and alert suppression." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/water-safety-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WaterIntakeSite": "entityId",
  "TreatmentPhase": "entityId",
  "JurisdictionAssessment": "entityId",
  "ThresholdBreach": "entityId",
  "SafetyReport": "entityId",
  "AlertSuppression": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-intake-site": {
    "objectType": "WaterIntakeSite",
    "primaryKey": "entityId"
  },
  "calibrate-treatment-phase": {
    "objectType": "TreatmentPhase",
    "primaryKey": "entityId"
  },
  "screen-threshold-breach": {
    "objectType": "ThresholdBreach",
    "primaryKey": "entityId"
  },
  "publish-safety-report": {
    "objectType": "SafetyReport",
    "primaryKey": "entityId"
  },
  "suppress-alert": {
    "objectType": "AlertSuppression",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
