import PresentationShell from './components/PresentationShell';
import { notes, titles } from './data/notes';
import S01 from './components/slides/S01_Cover';
import S02 from './components/slides/S02_WhoWeAre';
import S03 from './components/slides/S03_Consulate';
import S04 from './components/slides/S04_OfferWall';
import S05 from './components/slides/S05_Reach';
import S06 from './components/slides/S06_Companies';
import S07 from './components/slides/S07_Employers';
import S08 from './components/slides/S08_Partners';
import S09 from './components/slides/S09_Workflow';
import S10 from './components/slides/S10_Assessment';
import S11 from './components/slides/S11_LearnAI';
import S12 from './components/slides/S12_Labs';
import S13 from './components/slides/S13_Bootcamp';
import S14 from './components/slides/S14_P3';
import S15 from './components/slides/S15_CertMaster';
import S16 from './components/slides/S16_Connect';
import S17 from './components/slides/S17_CareerOS';
import S18 from './components/slides/S18_Products';
import S19 from './components/slides/S19_Mentors';
import S20 from './components/slides/S20_Voices';
import S21 from './components/slides/S21_Community';
import S22 from './components/slides/S22_Business';
import S23 from './components/slides/S23_Contact';

export default function App() {
	return (
		<PresentationShell title="匠人学院公司介绍" logoSrc={`${import.meta.env.BASE_URL}logo-zh-full.svg`} notes={notes} titles={titles} syncNamespace="jr-company-intro">
			<S01 />
			<S02 />
			<S03 />
			<S04 />
			<S05 />
			<S06 />
			<S07 />
			<S08 />
			<S09 />
			<S10 />
			<S11 />
			<S12 />
			<S13 />
			<S14 />
			<S15 />
			<S16 />
			<S17 />
			<S18 />
			<S19 />
			<S20 />
			<S21 />
			<S22 />
			<S23 />
		</PresentationShell>
	);
}
