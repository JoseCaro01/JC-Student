import { ScoreEnum } from "../../../../core";

export interface StudentProjectRequest {

    codeQuality: ScoreEnum;
    functionality: ScoreEnum;
    security: ScoreEnum;
    documentation: ScoreEnum;
    deployment: ScoreEnum;
    extra: ScoreEnum;
}

