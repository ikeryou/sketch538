import { MyDisplay } from "../core/myDisplay";
// -----------------------------------------
//
// -----------------------------------------
export class Contents extends MyDisplay {

  constructor(opt:any) {
    super(opt)

    this._init();
  }

  private _init(): void {
    // 初期化処理

  }

  protected _update(): void {
    super._update();
  }

  protected _resize(): void {
    super._resize();
  }
}