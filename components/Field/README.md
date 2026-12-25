A field gives one control its label and its help text.

```tsx
import { Field, Input } from 'opaline';

<Field label="Name" note="Enter a name of 40 letters or fewer."><Input /></Field>
<Field label="Weight" error="Enter a number, for example 4.20."><Input /></Field>
```

The field connects the label and the help text to its control. You do not write an `id`. `error` replaces `note` and marks the control in `bad`.

**Do**

- Write in `error` what the person must do: “Enter a number, for example 4.20.”
- Show an error after the person leaves the control or sends the form.

**Do not**

- Do not put two controls in one field.
- Do not write “Invalid value” or “Error”. These words do not help the person.

Opaline adds this component. Glisse does not have it.
