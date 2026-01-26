import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DialogDeleteSystem } from './dialog-delete-system';

describe('DialogDeleteSystem', () => {
  let component: DialogDeleteSystem;
  let fixture: ComponentFixture<DialogDeleteSystem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogDeleteSystem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DialogDeleteSystem);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
