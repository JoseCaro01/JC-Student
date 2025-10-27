/**
* Define the possible qualification states used in the API,
* reflecting the Java Enum.
*/
export enum ScoreEnum {
  INSUFFICIENT = 0,
  SUFFICIENT = 1,
  GOOD = 2,
  EXCELLENT = 3,
}

export namespace ScoreEnumUtils {

  export const values = [ScoreEnum.INSUFFICIENT,
  ScoreEnum.SUFFICIENT,
  ScoreEnum.GOOD,
  ScoreEnum.EXCELLENT]


}





