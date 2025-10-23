module ElmishLandTest.Shared

open System
open ElmishLand

type SharedModel = { stuff: int }

type SharedMsg =
    | BlahReceived of string

let init () =
    { stuff = 0 }
    , Command.ofPromise (fun _ -> promise { return "blah" }) () BlahReceived

let update (msg: SharedMsg) (model: SharedModel) =
    match msg with
    | BlahReceived s ->
        model, Command.none

// https://elmish.github.io/elmish/docs/subscription.html
let subscriptions _model : (string list * ((SharedMsg -> unit) -> IDisposable)) list = []
