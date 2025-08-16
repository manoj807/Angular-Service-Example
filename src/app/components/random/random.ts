import { Component, OnInit, Optional, Self, SkipSelf } from '@angular/core';
import { RandomeService } from '../../services/random.service';

@Component({
  selector: 'app-random',
  standalone: false,
  templateUrl: './random.html',
  styleUrl: './random.css',
  providers:[RandomeService]
})
export class Random implements OnInit{

  random=0
//  constructor( @Optional() private randomService: RandomeService)
  //constructor( @Self() private randomService: RandomeService)
  constructor( @SkipSelf() private randomService: RandomeService)
  {

  }

  ngOnInit(): void {
    if(this.randomService)
     this.random=this.randomService.getRandomeNumber();
     console.log(this.random)
  }

}
