import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonBackButton,
  IonButtons,
  IonSegment,
  IonSegmentButton,
  IonLabel
} from '@ionic/angular/standalone';
import { Bibles } from 'src/app/model/const/bibles';
import { Book } from 'src/app/model/book';
import { ProgressService } from 'src/app/services/progress.service';
import { Difficulty } from 'src/app/model/enum/difficulty';
import { EnumUtil } from 'src/app/services/enum-util';

@Component({
  selector: 'app-campaign-map',
  templateUrl: './campaign-map.component.html',
  styleUrls: ['./campaign-map.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonGrid,
    IonRow,
    IonCol,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonBackButton,
    IonButtons,
    IonSegment,
    IonSegmentButton,
    IonLabel
  ]
})
export class CampaignMapComponent implements OnInit {
  public selectedTestament: 'old' | 'new' = 'old';
  public bibleBooks: Book[] = Bibles.Default.books;
  public filteredBooks: Book[] = [];
  public difficultyLevels = EnumUtil.toArray(Difficulty);

  constructor(private router: Router, public progressService: ProgressService) {
  }

  ngOnInit() {
    this.filteredBooks = this.bibleBooks.filter(book => book.testament === this.selectedTestament);
  }

  selectBook(book: Book) {
    this.router.navigate(['/quiz-setup', book.bookId]);
  }

  switchTestament(testament: 'old' | 'new') {
    this.selectedTestament = testament;
    this.filteredBooks = this.bibleBooks.filter(book => book.testament === this.selectedTestament);
  }

}
