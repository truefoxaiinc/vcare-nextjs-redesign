import { describe, expect, it } from 'vitest';
import { storeHoursLines } from './store-hours';
import { businessJsonLd } from './seo';

describe('showroom store hours', () => {
  it('displays the requested weekday and weekend hours', () => {
    expect(storeHoursLines).toEqual([
      'Mon–Fri: 10:00 AM – 6:00 PM',
      'Sat–Sun: 10:00 AM – 5:00 PM',
    ]);
  });

  it('publishes the same hours for all seven days in business JSON-LD', () => {
    expect(businessJsonLd.openingHoursSpecification).toEqual([
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '10:00', closes: '18:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday', 'Sunday'], opens: '10:00', closes: '17:00' },
    ]);
  });
});
