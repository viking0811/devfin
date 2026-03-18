import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PromiseCardComponent } from './promise-card.component';

describe('PromiseCardComponent', () => {
  let component: PromiseCardComponent;
  let fixture: ComponentFixture<PromiseCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PromiseCardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PromiseCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
