import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { ExampleModel } from '../../models/example.model';

@Component({
  selector: 'app-example',
  templateUrl: './example.component.html',
  styleUrls: ['./example.component.css']
})
export class ExampleComponent implements OnInit {
  exampleData: ExampleModel[];

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.loadExampleData();
  }

  loadExampleData(): void {
    this.apiService.getExampleData().subscribe(data => {
      this.exampleData = data;
    });
  }
}