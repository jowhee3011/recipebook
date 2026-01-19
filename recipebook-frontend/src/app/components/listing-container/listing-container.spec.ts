import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListingContainer } from './listing-container';

describe('ListingContainer', () => {
  let component: ListingContainer;
  let fixture: ComponentFixture<ListingContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListingContainer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListingContainer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
