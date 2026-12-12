//#region imports
import { ChangeDetectionStrategy, Component, ElementRef, input, output, signal, viewChild } from '@angular/core';
import { IconComponent } from '../icon/icon.component';
//#endregion

//#region component
@Component({
  selector: 'app-dropzone',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './dropzone.component.html',
  styleUrl: './dropzone.component.scss',
})
//#endregion

export class DropzoneComponent {
  //#region variables
  readonly hint = input('PDF · DOCX · CSV · XLSX · TXT');
  readonly accept = input('.pdf,.docx,.csv,.xlsx,.txt');
  readonly multiple = input(true);
  readonly filesSelected = output<File[]>();
  protected readonly over = signal(false);
  protected readonly fileInput = viewChild.required<ElementRef<HTMLInputElement>>('picker');
  //#endregion

  //#region methods
  protected onPick(e: Event): void {
    const input = e.target as HTMLInputElement;
    if (input.files?.length) this.filesSelected.emit(Array.from(input.files));
    input.value = '';
  }
  protected onDrop(e: DragEvent): void {
    e.preventDefault(); this.over.set(false);
    if (e.dataTransfer?.files.length) this.filesSelected.emit(Array.from(e.dataTransfer.files));
  }
  //#endregion
}
