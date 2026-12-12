//#region imports
import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';
import { CRM_OPTIONS, NODE_LIBRARY, OPERATORS, RECORD_TYPES, VARIABLES } from '../../../../../core/data/mock-data';
import { FlowNode } from '../../../../../core/models';
import { StepActionsComponent } from '../../../../../components/step-actions/step-actions.component';
import { ModalComponent } from '../../../../../components/modal/modal.component';
import { SelectComponent } from '../../../../../components/select/select.component';
import { IconComponent } from '../../../../../components/icon/icon.component';
//#endregion

//#region component
@Component({
  selector: 'app-step-callflow',
  standalone: true,
  imports: [StepActionsComponent, ModalComponent, SelectComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './step-callflow.component.html',
  styleUrl: './step-callflow.component.scss',
})
//#endregion

export class StepCallflowComponent {
  //#region variables
  readonly back = output<void>();
  readonly next = output<void>();

  // #region State
  protected readonly mode = signal<'choose' | 'canvas'>('choose');
  protected readonly library = NODE_LIBRARY;
  protected readonly variables = VARIABLES;
  protected readonly operators = OPERATORS;
  protected readonly recordTypes = RECORD_TYPES;
  protected readonly crms = CRM_OPTIONS;
  protected readonly nodes = signal<FlowNode[]>([]);
  protected readonly editing = signal<FlowNode | null>(null);
  private nextId = 10;

  // modal form state
  protected readonly nodeName = signal('');
  protected readonly nodeText = signal('');
  protected readonly variable = signal('Budget');
  protected readonly operator = signal('>');
  protected readonly condValue = signal('');
  protected readonly recordType = signal('Lead');
  protected readonly crm = signal('');
  // #endregion
  //#endregion

  //#region methods
  // #region Flow actions
  private readonly aiFlow: FlowNode[] = [
    { id: 1, type: 'greeting', title: 'Greeting', subtitle: 'AI-generated personalized greeting', icon: 'message' },
    { id: 2, type: 'question', title: 'Ask Question', subtitle: 'Lead Qualification · 4 qualification questions', icon: 'help' },
    { id: 3, type: 'condition', title: 'IF/Else', subtitle: 'Budget Check · Budget > 1Cr', icon: 'split' },
    { id: 4, type: 'recommendation', title: 'AI Recommendation', subtitle: 'Luxury Property · Matched from pricing_sheet.xlsx', icon: 'sparkles' },
    { id: 5, type: 'recommendation', title: 'AI Recommendation', subtitle: 'Standard Property · Affordable segment matches', icon: 'sparkles' },
  ];
  protected startScratch(): void { this.nodes.set([]); this.mode.set('canvas'); }

  protected addNode(item: { type: string; title: string; icon: string }): void {
    this.nodes.update(n => [...n, { id: this.nextId++, type: item.type as FlowNode['type'], title: item.title, subtitle: 'Click to configure', icon: item.icon }]);
  }
  // #endregion

  // #region Modal
  protected edit(n: FlowNode): void {
    this.nodeName.set(n.title); this.nodeText.set('');
    this.editing.set(n);
  }
  protected modalTitle(n: FlowNode): string {
    return { condition: 'Condition Builder', record: 'Create Record Configuration', recommendation: 'AI Recommendation Configuration', question: 'Ask Question Configuration', greeting: 'Greetings' }[n.type as string] ?? n.title;
  }
  protected save(): void {
    const n = this.editing();
    if (n) {
      const subtitle = n.type === 'condition' ? `${this.variable()} ${this.operator()} ${this.condValue()}`.trim() : this.nodeText() || n.subtitle;
      this.nodes.update(list => list.map(x => (x.id === n.id ? { ...x, title: this.nodeName() || x.title, subtitle } : x)));
    }
    this.editing.set(null);
  }
  // #endregion

  constructor() {
    // "Generate with AI" pre-fills the canvas; "Start from scratch" empties it.
    this.nodes.set(this.aiFlow);
  }
  //#endregion
}
