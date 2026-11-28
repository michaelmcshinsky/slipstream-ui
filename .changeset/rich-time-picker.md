---
"@slipstream-ui/core": minor
---

TimePicker gains a rich mode: `format="12h"` renders a button trigger with an hour/minute/AM-PM Popover panel (native selects, platform keyboard and screen-reader behavior) because input[type=time] cannot show AM/PM portably. New `minuteStep`, `min` and `max` props apply to both formats — `minuteStep` also sets the native input's step attribute. The emitted contract is unchanged: `value`/`onValueChange` stay "HH:MM" in both modes.
