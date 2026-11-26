import { Component, input, output } from '@angular/core';

/** Optional free-text comment with a character counter. */
@Component({
  selector: 'app-comment-field',
  templateUrl: './comment-field.html',
})
export class CommentField {
  readonly value = input('');
  readonly maxLength = input(1000);
  /** Highlights the step number once the previous step is done. */
  readonly active = input(false);

  readonly valueChange = output<string>();

  protected onInput(event: Event): void {
    this.valueChange.emit((event.target as HTMLTextAreaElement).value);
  }
}
