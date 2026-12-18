export interface FolderinfoDto {
  name: String;
  size: number;
  subfolder: Array<FolderinfoDto>;
  mainFrac : number; //how much of topmost root folder it is
}
