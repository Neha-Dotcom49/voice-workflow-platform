//#region imports
import { ChangeDetectionStrategy, Component, computed, output, signal } from '@angular/core';
import { COLLECTIONS, KB_DOCUMENTS, KB_WEBSITES, SAMPLE_URLS, TRAINING_STATUS } from '../../../../../core/data/mock-data';
import { StepActionsComponent } from '../../../../../components/step-actions/step-actions.component';
import { DropzoneComponent } from '../../../../../components/dropzone/dropzone.component';
import { ModalComponent } from '../../../../../components/modal/modal.component';
import { IconComponent } from '../../../../../components/icon/icon.component';
//#endregion

//#region types
interface UploadedFile { name: string; size: string; }
//#endregion

//#region component
@Component({
  selector: 'app-step-knowledge',
  standalone: true,
  imports: [StepActionsComponent, DropzoneComponent, ModalComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './step-knowledge.component.html',
  styleUrl: './step-knowledge.component.scss',
})
//#endregion

export class StepKnowledgeComponent {
  //#region variables
  readonly back = output<void>();
  readonly next = output<void>();

  // #region State
  protected readonly modes = ['Files', 'Website'];
  protected readonly mode = signal('Files');
  protected readonly files = signal<UploadedFile[]>([
    { name: 'Faq.Pdf', size: '2.4 MB' }, { name: 'Product_catalog.Docx', size: '1.8 MB' }, { name: 'Pricing_sheet.Xlsx', size: '0.8 MB' },
  ]);
  protected readonly url = signal('');
  protected readonly urls = signal<string[]>([]);
  protected readonly status = TRAINING_STATUS;

  protected readonly showKb = signal(false);
  protected readonly kbTabs = ['Collections', 'Documents', 'Websites'];
  protected readonly kbTab = signal('Collections');
  protected readonly kbSel = signal<Set<string>>(new Set());
  protected readonly kbItems = computed(() => (this.kbTab() === 'Collections' ? COLLECTIONS : this.kbTab() === 'Documents' ? KB_DOCUMENTS : KB_WEBSITES));
  // #endregion
  //#endregion

  //#region methods
  // #region Files
  protected addFiles(list: File[]): void {
    const mapped = list.map(f => ({ name: f.name, size: `${(f.size / 1_048_576).toFixed(1)} MB` }));
    this.files.update(cur => [...cur, ...mapped]);
  }
  protected removeFile(i: number): void { this.files.update(f => f.filter((_, k) => k !== i)); }
  // #endregion

  // #region Website
  protected fetchLinks(): void {
    const base = this.url().trim();
    this.urls.set(base ? [base, ...SAMPLE_URLS.slice(1)] : SAMPLE_URLS);
  }
  protected removeUrl(i: number): void { this.urls.update(u => u.filter((_, k) => k !== i)); }
  // #endregion

  // #region Existing knowledge modal
  protected toggleKb(name: string): void {
    this.kbSel.update(s => { const n = new Set(s); n.has(name) ? n.delete(name) : n.add(name); return n; });
  }
  protected saveKb(): void {
    const picked = [...this.kbSel()].map(n => ({ name: `${n} (existing)`, size: 'Linked' }));
    this.files.update(f => [...f, ...picked.filter(p => !f.some(x => x.name === p.name))]);
    this.showKb.set(false);
  }
  // #endregion
  //#endregion
}
