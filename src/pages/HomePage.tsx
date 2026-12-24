import { Hero } from '../sections/Hero';
import { DeliverStrip } from '../sections/DeliverStrip';
import { Services } from '../sections/Services';
import { Partners } from '../sections/Partners';
import { Why } from '../sections/Why';
import { Spotlight } from '../sections/Spotlight';
import { Commitments } from '../sections/Commitments';
import { Stats } from '../sections/Stats';
import { Process } from '../sections/Process';
import { Credentials } from '../sections/Credentials';
import { LatestPosts } from '../sections/LatestPosts';

export function HomePage() {
  return (
    <>
      <Hero />
      <DeliverStrip />
      <Services />
      <Partners />
      <Why />
      <Spotlight />
      <Commitments />
      <Stats />
      <Process />
      <Credentials />
      <LatestPosts />
    </>
  );
}
