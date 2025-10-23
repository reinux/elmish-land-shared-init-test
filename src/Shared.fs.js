import { Union, Record } from "../.elmish-land/App/fable_modules/fable-library-js.4.25.0/Types.js";
import { union_type, string_type, record_type, int32_type } from "../.elmish-land/App/fable_modules/fable-library-js.4.25.0/Reflection.js";
import { Command_none, Command_ofPromise } from "../.elmish-land/Base/Command.fs.js";
import { PromiseBuilder__Delay_62FBFDE1, PromiseBuilder__Run_212F1D4B } from "../.elmish-land/App/fable_modules/Fable.Promise.3.2.0/Promise.fs.js";
import { promise } from "../.elmish-land/App/fable_modules/Fable.Promise.3.2.0/PromiseImpl.fs.js";
import { empty } from "../.elmish-land/App/fable_modules/fable-library-js.4.25.0/List.js";

export class SharedModel extends Record {
    constructor(stuff) {
        super();
        this.stuff = (stuff | 0);
    }
}

export function SharedModel_$reflection() {
    return record_type("ElmishLandTest.Shared.SharedModel", [], SharedModel, () => [["stuff", int32_type]]);
}

export class SharedMsg extends Union {
    constructor(Item) {
        super();
        this.tag = 0;
        this.fields = [Item];
    }
    cases() {
        return ["BlahReceived"];
    }
}

export function SharedMsg_$reflection() {
    return union_type("ElmishLandTest.Shared.SharedMsg", [], SharedMsg, () => [[["Item", string_type]]]);
}

export function init() {
    return [new SharedModel(0), Command_ofPromise(() => PromiseBuilder__Run_212F1D4B(promise, PromiseBuilder__Delay_62FBFDE1(promise, () => (Promise.resolve("blah")))), undefined, (Item) => (new SharedMsg(Item)))];
}

export function update(msg, model) {
    const s = msg.fields[0];
    return [model, Command_none()];
}

export function subscriptions(_model) {
    return empty();
}

