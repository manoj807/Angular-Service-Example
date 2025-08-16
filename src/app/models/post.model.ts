export class PostModel {

public content:string;
  constructor(
    public id: number,
    public title: string,
    public body: string,
    public userId: number
  ) {
    this.content = "";
  }
}
