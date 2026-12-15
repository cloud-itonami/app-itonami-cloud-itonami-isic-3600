import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-3600 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWaterIntakeSite = defineObject({
  apiName: "WaterIntakeSite",
  displayName: "Water Intake Site",
  pluralDisplayName: "Water Intake Sites",
  description: "A physical water collection or intake point monitored by the water-utility actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteCode: str(),
    latitude: dbl(),
    longitude: dbl(),
    capacityLitersPerHour: int(),
    commissionedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreatmentPhase = defineObject({
  apiName: "TreatmentPhase",
  displayName: "Treatment Phase",
  pluralDisplayName: "Treatment Phases",
  description: "A discrete phase in the water treatment pipeline (e.g., sedimentation, filtration, disinfection).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseCode: str(),
    phaseOrder: int(),
    residenceTimeMinutes: int(),
    chemicalDosagePpm: dbl(),
    lastCalibratedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionAssessment = defineObject({
  apiName: "JurisdictionAssessment",
  displayName: "Jurisdiction Assessment",
  pluralDisplayName: "Jurisdiction Assessments",
  description: "An evaluation of regulatory jurisdiction and compliance status for a water supply area.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentCode: str(),
    regulatoryBody: str(),
    complianceScore: dbl(),
    lastReviewedAt: ts(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThresholdBreach = defineObject({
  apiName: "ThresholdBreach",
  displayName: "Threshold Breach",
  pluralDisplayName: "Threshold Breachs",
  description: "A detected exceedance of a water quality or operational threshold at a monitored site or phase.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    breachCode: str(),
    measuredValue: dbl(),
    thresholdValue: dbl(),
    detectedAt: ts(),
    severityLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyReport = defineObject({
  apiName: "SafetyReport",
  displayName: "Safety Report",
  pluralDisplayName: "Safety Reports",
  description: "A published report documenting water safety metrics, breaches, and remediation actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportCode: str(),
    title: str(),
    publishedAt: ts(),
    pageCount: int(),
    isPublic: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAlertSuppression = defineObject({
  apiName: "AlertSuppression",
  displayName: "Alert Suppression",
  pluralDisplayName: "Alert Suppressions",
  description: "A record of an alert that was intentionally suppressed or deferred based on operational rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    suppressionCode: str(),
    reason: str(),
    suppressedAt: ts(),
    durationMinutes: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteHasTreatmentPhase = defineLink({
  apiName: "siteHasTreatmentPhase",
  one: {
    object: objWaterIntakeSite,
    metadata: {
      apiName: "treatmentPhases",
      displayName: "treatmentPhases",
      pluralDisplayName: "treatmentPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentPhase,
    metadata: {
      apiName: "parentSite",
      displayName: "parentSite",
      pluralDisplayName: "parentSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteCoveredByAssessment = defineLink({
  apiName: "siteCoveredByAssessment",
  one: {
    object: objWaterIntakeSite,
    metadata: {
      apiName: "jurisdictionAssessments",
      displayName: "jurisdictionAssessments",
      pluralDisplayName: "jurisdictionAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "parentSite",
      displayName: "parentSite",
      pluralDisplayName: "parentSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseGeneratedBreach = defineLink({
  apiName: "phaseGeneratedBreach",
  one: {
    object: objTreatmentPhase,
    metadata: {
      apiName: "thresholdBreaches",
      displayName: "thresholdBreaches",
      pluralDisplayName: "thresholdBreaches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThresholdBreach,
    metadata: {
      apiName: "parentPhase",
      displayName: "parentPhase",
      pluralDisplayName: "parentPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBreachDocumentedByReport = defineLink({
  apiName: "breachDocumentedByReport",
  one: {
    object: objThresholdBreach,
    metadata: {
      apiName: "safetyReports",
      displayName: "safetyReports",
      pluralDisplayName: "safetyReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyReport,
    metadata: {
      apiName: "parentBreach",
      displayName: "parentBreach",
      pluralDisplayName: "parentBreach",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReportTriggersSuppression = defineLink({
  apiName: "reportTriggersSuppression",
  one: {
    object: objSafetyReport,
    metadata: {
      apiName: "alertSuppressions",
      displayName: "alertSuppressions",
      pluralDisplayName: "alertSuppressions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAlertSuppression,
    metadata: {
      apiName: "parentReport",
      displayName: "parentReport",
      pluralDisplayName: "parentReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterIntakeSite = defineCreateObjectAction({
  objectType: objWaterIntakeSite,
  apiName: "register-intake-site",
  displayName: "Register Intake Site",
  description: "Register a new water intake site with geographic coordinates and capacity specifications.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteCode: reqStr(),
    latitude: reqDbl(),
    longitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibrateTreatmentPhase = defineCreateObjectAction({
  objectType: objTreatmentPhase,
  apiName: "calibrate-treatment-phase",
  displayName: "Calibrate Treatment Phase",
  description: "Update the calibration timestamp and chemical dosage parameters for a treatment phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseCode: reqStr(),
    phaseOrder: reqInt(),
    residenceTimeMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenThresholdBreach = defineCreateObjectAction({
  objectType: objThresholdBreach,
  apiName: "screen-threshold-breach",
  displayName: "Screen Threshold Breach",
  description: "Create or update a threshold breach record when measured values exceed regulatory limits.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    breachCode: reqStr(),
    measuredValue: reqDbl(),
    thresholdValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSafetyReport = defineCreateObjectAction({
  objectType: objSafetyReport,
  apiName: "publish-safety-report",
  displayName: "Publish Safety Report",
  description: "Finalize and publish a water safety report containing breach summaries and remediation status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportCode: reqStr(),
    title: reqStr(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSuppressAlert = defineCreateObjectAction({
  objectType: objAlertSuppression,
  apiName: "suppress-alert",
  displayName: "Suppress Alert",
  description: "Create an alert suppression record with justification and duration for deferred notifications.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    suppressionCode: reqStr(),
    reason: reqStr(),
    suppressedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
