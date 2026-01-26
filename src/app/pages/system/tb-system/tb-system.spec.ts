import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TbSystem } from './tb-system';

describe('TbSystem', () => {
  let component: TbSystem;
  let fixture: ComponentFixture<TbSystem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TbSystem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TbSystem);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
