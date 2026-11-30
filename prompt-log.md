## Entry: <task 1>

- Tier: chat 
- What I was trying to do: Ask for explanation on how my RSVP toggle component was working
- Prompt / instruction given (exact wording):
    Here is some code of mine, can you take a look at this function and explain to me what it is doing and what the output would look like, ignore the console.logs. If you want some other files or more information let me know. After we have gone over that, can you tell me what you would expect to see/happen if we had the inputs:
        {status: "success", {id: 3, name: person_3, email: person_3@hotmail.com, created_at: 26-11-30}}
        id: 6
        list of rsvped events: [1, 3, 5, 6]

- What came back (summary, or a link/paste of the diff or snippet):
    What it does, step by step

    Props: it takes an event id (a number).
    User check: useUserContext() gives it userState, which has a status (the code checks for "success", presumably meaning the user is logged in / loaded).
    Current RSVPs: useMyRsvps() returns eventState, which appears to be an array of events the current user has RSVPed to.
    Initial RSVP status: hasRsvped is computed by checking whether any event in that array has an id matching this component's id.
    RSVP actions: useRsvp(id, hasRsvped) returns:
    rsvp and unRsvp: functions to add or remove the RSVP
    rsvpState: a boolean tracking the current RSVP status for this event (seeded with hasRsvped, I'd assume)
    Render:
    If userState.status isn't "success", it renders nothing.
    If it is, then:
    rsvpState === true → a button labeled unRSVP that calls unRsvp
    otherwise → a button labeled RSVP that calls rsvp


    Timeline

    Render 1 (on mount)

    eventState = [], so hasRsvped = false, and rsvpState starts as false.
    status is "success", so the button renders as RSVP.
    Meanwhile useMyRsvps starts its fetch, and useRsvp's sync effect runs but sets false to false, which does nothing.

    Render 2 (fetch completes)

    eventState becomes the events with ids 1, 3, 5 and 6.
    .some(event => event.id === 6) is true, so hasRsvped = true.
    The [hasRsvped] dependency changed, so the effect fires and calls setRsvpState(true).

    Render 3

    rsvpState is true, so the button becomes unRSVP.

    What the user sees: the button reads RSVP for a brief moment (however long the fetch takes), then flips to unRSVP. That's the flash I flagged earlier.

    If they then click unRSVP
    unRsvp() runs: isLoading goes true and error is cleared.
    It calls delRsvp(6, token).
    On success: rsvpState becomes false and the button flips to RSVP.
    On failure: error is set, rsvpState stays true, and the button stays unRSVP. Nothing is shown to the user, since RSVPToggle doesn't read error.
- Accepted, rejected, or modified (and why):

- How I verified it (what I actually ran, read, or checked):
    I loaded my site and backend and navigated, logged in as a user and navigated to an event they had rsvped to and saw the button said unRsvp.

- Partner's checkpoint comments: Could narrow down and tailor ontop specific part of the file rather than a vague explain the entire function.


## Entry: <task 2>

- Tier: in-editor
- What I was trying to do:
    Add format Event time for event card
- InlineEditor uggestions:
    Added paramaters to function with completion, added datetime format using completion, added the formatted datetime variables, rejected suggested return endtime - starttime.
- Partner's checkpoint comments: 


## Entry: <task 3>

- Tier: CLI agent
- What I was trying to do:
    Create a shared error message component that displays error as a pop up. It will be used by all pages. 
- Prompt / instruction given (exact wording):
    Add an error message component that is a pop up that appears on any screen. It should replace the current error message functionality that exists and if an API error such as someone trying to login with incorrect details, or registering an account with an already used email, instead of the error message appearing where it is, a pop up should appear detailing it. There may be some cases where this error messaging is needed which hasn't been implemented yet, such as in the update event or new event form. Do this and then list all the different error cases and messages that could occur after you are done so i can test them.
    this is ok but you removed error state from being error state from being passed through so if there is an error with a page as a whole then the refetch function should appear, but instead it doesn't. For example if i went to browse events while the backend is down, it says loading events, fails to load events and displays the error message, but then it goes back to loading and sends the request again and so on and so on, stuck in a loop continuaosly flopping back between laoding and error message displayed and then sending another request
- Diff review:
    Edited all hook files to change where error messaging went, edited every component that used error messaging to remove the error messaging that would appear on the page, touched ErrorToast.tsx component which contains the error messaging layout and ErrorToastContex.tsc . 
- Partner's checkpoint comments:
    Maybe start at a smaller scale change and be much more explicit in what you want the agent to change and not change, what files to look in and what files not to touch. Could be more strict in instructions in how you want the agent to implement the change. Don't give it as much free reign to alter the code how it wants.