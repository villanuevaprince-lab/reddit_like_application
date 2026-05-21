export class Article {
  votes: number;

  constructor(
    public title: string,
    public link: string,
    votes = 0
  ) {
    this.votes = votes;
  }

  voteUp(): void {
    this.votes += 1;
  }

  voteDown(): void {
    this.votes -= 1;
  }
}
