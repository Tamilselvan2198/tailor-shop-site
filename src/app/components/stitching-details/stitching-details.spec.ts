import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StitchingDetails } from './stitching-details';

describe('StitchingDetails', () => {
  let component: StitchingDetails;
  let fixture: ComponentFixture<StitchingDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StitchingDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(StitchingDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
