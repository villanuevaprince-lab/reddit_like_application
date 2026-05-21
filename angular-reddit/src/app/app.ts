import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ArticleComponent } from './article/article';
import { Article } from './article/article.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ArticleComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  articles: Article[] = [
    new Article('Angular', 'https://angular.io', 3),
    new Article('ISS - Campi elettromagnetici', 'https://www.iss.it', 1)
  ];

  addArticle(title: HTMLInputElement, link: HTMLInputElement): boolean {
    console.log(`Adding article title: ${title.value} and link: ${link.value}`);
    this.articles.push(new Article(title.value, link.value));
    title.value = '';
    link.value = '';
    title.focus();
    return false;
  }

  sortedArticles(): Article[] {
    return this.articles.slice().sort((a, b) => b.votes - a.votes);
  }
}
