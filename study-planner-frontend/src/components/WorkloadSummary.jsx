import Accordion from "react-bootstrap/Accordion";
import ProgressBar from "react-bootstrap/ProgressBar";
import {
  hoursLeft,
  countDueThisWeek,
  countOverdue,
  summariseByModule,
} from "../utils/workload";

/** @param {number} hours */
const formatHours = (hours) => `${String(hours)} ${hours === 1 ? "hour" : "hours"}`;

// An overview of the student's workload, shown above the task list. It is
// given the full task list as a prop (Labs 2 and 3), so it always reflects
// every task, whatever filters are set further down the page.
const WorkloadSummary = ({ tasks }) => {
  const totalHours = hoursLeft(tasks);
  const dueThisWeek = countDueThisWeek(tasks);
  const overdue = countOverdue(tasks);
  const modules = summariseByModule(tasks);

  return (
    <section aria-labelledby="workload-heading" className="mb-4">
      <h2 id="workload-heading" className="h5">
        Your workload
      </h2>

      {/* Three Bootstrap cards for the key numbers, like the cards in Lab 4 */}
      <div className="row g-2 g-sm-3 mb-3">
        <div className="col-4">
          <div className="card h-100">
            <div className="card-body p-2 p-sm-3">
              <p className="text-muted small mb-1">Hours left</p>
              <p className="h3 mb-0">{totalHours}</p>
              <p className="small text-muted mb-0 d-none d-sm-block">
                estimated, on unfinished tasks
              </p>
            </div>
          </div>
        </div>
        <div className="col-4">
          <div className="card h-100">
            <div className="card-body p-2 p-sm-3">
              <p className="text-muted small mb-1">Due this week</p>
              <p className="h3 mb-0">{dueThisWeek}</p>
              <p className="small text-muted mb-0 d-none d-sm-block">
                in the next 7 days
              </p>
            </div>
          </div>
        </div>
        <div className="col-4">
          <div className={`card h-100${overdue > 0 ? " border-danger" : ""}`}>
            <div className="card-body p-2 p-sm-3">
              <p className="text-muted small mb-1">Overdue</p>
              <p className={`h3 mb-0${overdue > 0 ? " text-danger" : ""}`}>
                {overdue}
              </p>
              <p className="small text-muted mb-0 d-none d-sm-block">
                {overdue > 0 ? "past their deadline" : "nothing overdue"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Per-module progress, folded away in an Accordion (Lab 2) so it
          doesn't push the task list down the page */}
      <Accordion>
        <Accordion.Item eventKey="modules">
          <Accordion.Header>Progress by module</Accordion.Header>
          <Accordion.Body>
            {modules.map((summary) => (
              <div key={summary.module} className="mb-3">
                <div className="d-flex flex-wrap justify-content-between gap-1 small mb-1">
                  <strong>{summary.module}</strong>
                  <span className="text-muted">
                    {summary.done} of {summary.total} done ·{" "}
                    {formatHours(summary.hoursLeft)} left
                  </span>
                </div>
                <ProgressBar
                  now={summary.percent}
                  label={`${String(summary.percent)}%`}
                  variant="success"
                  aria-label={`${summary.module}: ${String(summary.percent)}% complete`}
                />
              </div>
            ))}
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
    </section>
  );
};

export default WorkloadSummary;
