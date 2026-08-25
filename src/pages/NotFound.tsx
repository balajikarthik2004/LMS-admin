import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';

export function NotFound() {
  return (
    <Card>
      <EmptyState
        icon={<Compass className="h-6 w-6" />}
        title="That page does not exist"
        description="The link may be out of date, or the record was removed. Head back to the dashboard and try again from there."
        action={
          <Link
            to="/"
            className="inline-flex h-10 items-center gap-sm rounded-lg bg-primary-container px-lg text-body-sm font-medium text-white shadow-card transition-all hover:bg-primary-hover hover:shadow-card-hover"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to dashboard
          </Link>
        }
      />
    </Card>
  );
}
