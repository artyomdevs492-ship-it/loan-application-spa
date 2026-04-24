import { useBodyScrollLock } from '../../../hooks/useBodyScrollLock.ts'
import { useApplicationStore } from '../../../hooks/useApplicationStore.ts'
import { Button } from '../../../shared/ui/Button.tsx'
import { getApprovalMessage } from '../../../entities/application/model/selectors.ts'

export function LoanConfirmationModal() {
  const {
    actions: { closeConfirmation },
    state: { confirmation },
  } = useApplicationStore()

  useBodyScrollLock(Boolean(confirmation))

  if (!confirmation) {
    return null
  }

  return (
    <div className="modal-backdrop" role="presentation" onClick={closeConfirmation}>
      <section
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="loan-confirmation-title"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="eyebrow">Заявка отправлена</p>
        <h2 id="loan-confirmation-title">Решение по займу</h2>
        <p className="modal-message">{getApprovalMessage(confirmation)}</p>
        <Button type="button" onClick={closeConfirmation}>
          Закрыть
        </Button>
      </section>
    </div>
  )
}
