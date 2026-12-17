import { LocalizedString } from '@angular/compiler';
import { Component, OnInit, ViewChild } from '@angular/core';
import {   IgxGridComponent,
  IgxSummaryResult,
  IgxDateSummaryOperand,
  IColumnPipeArgs, 
  changei18n} from "igniteui-angular";
import { IgxResourceStringsJA } from 'igniteui-angular-i18n';
import { DATA } from "./data";

class MyDateSummary extends IgxDateSummaryOperand {
  operate(
    columnData: any[],
    allData = [],
    fieldName,
    locale: string,
    pipeArgs: IColumnPipeArgs
  ): IgxSummaryResult[] {
    const pipeArgs1: IColumnPipeArgs = {
      format: "yyyy年MM月dd",
      timezone: "UTC",
      digitsInfo: "1.1-2"
    };
    const result = super.operate(
      columnData,
      allData,
      fieldName,
      locale,
      pipeArgs1
    );
    return result;
  }
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  @ViewChild("grid1", { read: IgxGridComponent, static: true })
  public grid1: IgxGridComponent;
  public myDateSummary = MyDateSummary;

  public data;

  constructor() {
    this.data = DATA;
  }

  public ngOnInit() {
    changei18n(IgxResourceStringsJA);
  }
}
