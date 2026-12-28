import { Component } from '@angular/core';
import { ColorBox } from './features/color-box/color-box';
import { TtcCalculator } from './features/ttc-calculator/ttc-calculator';
import { CvList } from './features/cv-list/cv-list';
import { CvDetail } from './features/cv-detail/cv-detail';
import { MiniWord } from './features/mini-word/mini-word';
import { TodoWidget } from './features/todo/todo';
import { WeekTodo } from './features/week-todo/week-todo';
import { HiredList } from './features/hired-list/hired-list';
import { Toast } from './features/toast/toast';
import { RainbowDirective } from './core/directives/rainbow';

/**
 * TP1: no routing/navigation yet (that is TP2's job, per its own subject).
 * This root component simply stacks every exercise one after another so
 * everything stays reachable and testable on a single page.
 */
@Component({
  selector: 'app-root',
  imports: [
    ColorBox,
    TtcCalculator,
    CvList,
    CvDetail,
    MiniWord,
    TodoWidget,
    WeekTodo,
    HiredList,
    Toast,
    RainbowDirective,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
