import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginGPAYComponent } from './login-gpay.component';

describe('LoginGPAYComponent', () => {
  let component: LoginGPAYComponent;
  let fixture: ComponentFixture<LoginGPAYComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LoginGPAYComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginGPAYComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
