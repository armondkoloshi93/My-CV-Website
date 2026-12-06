import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/cvData';

interface ProjectDialogProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('close', handleClose);

    // Light-dismiss fallback when browser lacks HTMLDialogElement.prototype.closedBy
    let cleanupFallback: (() => void) | undefined;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupFallback?.();
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {project && (
        <>
          <div className="dialog-header">
            <div>
              <p className="dialog-kicker">
                {project.client} • {project.domain}
              </p>
              <h1 id="project-dialog-title" className="dialog-title">
                {project.title}
              </h1>
            </div>
            <form method="dialog">
              <button
                type="submit"
                value="close"
                className="btn-outline"
                aria-label="Close project details"
                autoFocus
              >
                <X size={16} />
                Close
              </button>
            </form>
          </div>

          <div className="dialog-body">
            <p style={{ marginTop: 0, color: 'var(--ink-secondary)' }}>{project.summary}</p>

            <p className="dialog-subhead">Delivered Scope</p>
            <ul className="exp-bullets">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="dialog-subhead">Implementation Notes</p>
            <ul className="exp-bullets">
              {project.architectureNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>

            <p className="dialog-subhead">Technologies</p>
            <div className="tag-row">
              {project.stack.map((tech) => (
                <span key={tech} className="tag-chip">
                  {tech}
                </span>
              ))}
            </div>

            <div className="dialog-actions">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-solid"
              >
                Visit {project.domain}
                <ArrowUpRight size={15} />
              </a>
              <form method="dialog">
                <button type="submit" value="done" className="btn-outline">
                  Done
                </button>
              </form>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
