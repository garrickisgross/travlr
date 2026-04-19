import { Component, OnInit } from '@angular/core';
import { JsonPipe, CurrencyPipe, CommonModule } from '@angular/common';
import { trips } from '../data/trips';
import { TripCard } from '../trip-card/trip-card';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';


@Component({
  selector: 'app-trip-listing',
  imports: [CommonModule, JsonPipe, CurrencyPipe, TripCard],
  standalone: true,
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css',
  providers: [TripData]
})
export class TripListing {
  trips$: Observable<Trip[]>;
  message: string = ""
  
  constructor(
    private tripDataService: TripData,
    private router: Router          
  ){
    console.log("Trip Listing Constructor")
    this.trips$ = this.tripDataService.getTrips();
  }

  public addTrip(): void {
    this.router.navigate(['add-trip']);
  }
}
