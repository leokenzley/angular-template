import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DefaultStatusComponent } from './default-status-component';

describe('DefaultStatusComponent', () => {
  let component: DefaultStatusComponent;
  let fixture: ComponentFixture<DefaultStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DefaultStatusComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DefaultStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
