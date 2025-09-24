/**
 * Route Animations - Smooth page transitions
 * Material Design inspired animations for route changes
 */

import { trigger, transition, style, animate, query, group } from '@angular/animations';

export const routeAnimations = trigger('routeAnimations', [
  transition('* <=> *', [
    query(':enter, :leave', [
      style({
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        opacity: 0
      })
    ], { optional: true }),
    
    query(':enter', [
      style({ opacity: 0, transform: 'translateY(20px)' })
    ], { optional: true }),
    
    group([
      query(':leave', [
        animate('0.3s ease-out', style({ 
          opacity: 0, 
          transform: 'translateY(-20px)' 
        }))
      ], { optional: true }),
      
      query(':enter', [
        animate('0.4s 0.1s ease-out', style({ 
          opacity: 1, 
          transform: 'translateY(0)' 
        }))
      ], { optional: true })
    ])
  ])
]);