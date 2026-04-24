import { NavLink, Outlet } from 'react-router-dom'
import { applicationSteps } from '../model/steps.ts'
import { getApplicantName } from '../../../entities/application/model/selectors.ts'
import { useApplicationStore } from '../../../hooks/useApplicationStore.ts'

export function ApplicationLayout() {
  const {
    state: { form },
  } = useApplicationStore()

  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <p className="eyebrow">Credit Flow</p>
        <h1>Онлайн-заявка на займ</h1>
        <p className="lead">
          Последовательно заполните три шага. Данные сохраняются между экранами и
          доступны на любом этапе сценария.
        </p>

        <nav className="steps" aria-label="Прогресс заполнения заявки">
          {applicationSteps.map((step) => (
            <NavLink
              key={step.path}
              to={step.path}
              className={({ isActive }) =>
                `step-card${isActive ? ' step-card-active' : ''}`
              }
            >
              <span className="step-number">{step.number}</span>
              <span>{step.label}</span>
            </NavLink>
          ))}
        </nav>

        <section className="summary-panel" aria-label="Текущий черновик заявки">
          <p className="summary-title">Черновик заявки</p>
          <dl className="summary-list">
            <div>
              <dt>Заявитель</dt>
              <dd>{getApplicantName(form) || 'Не заполнено'}</dd>
            </div>
            <div>
              <dt>Телефон</dt>
              <dd>{form.phone || 'Не заполнено'}</dd>
            </div>
            <div>
              <dt>Сумма</dt>
              <dd>${form.loanAmount}</dd>
            </div>
            <div>
              <dt>Срок</dt>
              <dd>{form.loanTerm} дней</dd>
            </div>
          </dl>
        </section>
      </aside>

      <main className="app-content">
        <Outlet />
      </main>
    </div>
  )
}
