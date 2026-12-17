import { DatePipe, registerLocaleData } from '@angular/common';
import localeJa from '@angular/common/locales/ja';
import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { changei18n, IgxSummaryOperand, IgxSummaryResult } from '@infragistics/igniteui-angular/core';
import { IGX_GRID_DIRECTIVES } from '@infragistics/igniteui-angular/grids/grid';
import { IgxResourceStringsJA } from 'igniteui-angular-i18n';
import { DATA } from './data';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IGX_GRID_DIRECTIVES, DatePipe],
})
export class Home implements OnInit {
  protected readonly data = DATA;

  ngOnInit(): void {
    registerLocaleData(localeJa);
    changei18n(IgxResourceStringsJA);
  }

  // 最新版の IgxDateSummaryOperand.operate は locale と pipeArgs を受け取らないため、summaryFormatter で表示形式を指定する
  protected readonly dateSummaryFormatter = (summary: IgxSummaryResult, _operand: IgxSummaryOperand): unknown => {
    const result = summary.summaryResult;
    if (summary.key !== 'count' && result !== null && result !== undefined) {
      return new DatePipe('ja').transform(result, 'yyyy年MM月dd日', 'UTC');
    }
    return result;
  };
}
