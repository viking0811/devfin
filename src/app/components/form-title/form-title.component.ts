import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-form-title',
  templateUrl: './form-title.component.html',
  styleUrls: ['./form-title.component.css']
})
export class FormTitleComponent implements OnInit {
  @Input() icon = ''
  @Input() label = ''
  @Input() note = ''
  @Input() isLonger = false

  constructor() { }

  ngOnInit(): void {
  }

}
