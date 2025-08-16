import { Injectable } from "@angular/core";

@Injectable()
export class RandomeService{

    getRandomeNumber():number
    {
        return Math.random()*100;
    
    }

}