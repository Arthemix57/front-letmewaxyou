
import { useTranslation } from 'react-i18next';
import ajj from './ajj.jpg';
import artsEmpire from './arts-empire.png';
import b2m from './b2m.jpeg';
import banzey from './banzey.jpeg';
import bfb from './bfb.png';
import culturepedia from './culturepedia.jpeg';
import diene from './diene.jpg';
import iyam from './iyam.jpg';
import luga from './luga.jpeg';
import mklbeauty from './mklbeauty.jpg';
import oppe from './Oppe.jpeg';
import './partners.css';
import plaisirBachiques from './plaisir-bachiques.jpg';
import sogbu from './sogbu.png';
import muntu from './muntuwarriors.png';

const partnersItem: { name: string, link: string, image: string, description: string }[] = [
    {
        name: 'Plaisirs Bachiques',
        link: 'https://www.plaisirs-bachiques.fr/',
        image: plaisirBachiques,
        description: 'plaisir_bachiques',
    }, {
        name: 'Diene',
        link: 'https://www.dienecreations.com/',
        image: diene,
        description: 'diene',
    }, {
        name: 'Arts Empire',
        link: 'https://fr-fr.facebook.com/EmpireWeAre/',
        image: artsEmpire,
        description: 'artsEmpire',
    }, {
        name: 'Iyam',
        link: 'https://instagram.com/iyam_paris?igshid=YmMyMTA2M2Y=',
        image: iyam,
        description: 'iyam',
    }, {
        name: 'GMLK Paris',
        link: 'https://www.gmlk-paris.com/',
        image: mklbeauty,
        description: 'gmlk',
    }, {
        name: 'OPPE',
        link: 'https://instagram.com/ep___creation?igshid=YmMyMTA2M2Y=',
        image: oppe,
        description: 'oppe',
    }, {
        name: 'BFB Agency',
        link: '',
        image: bfb,
        description: 'bfb',
    }, {
        name: 'AJJ video',
        link: '',
        image: ajj,
        description: 'ajj',
    }, {
        name: 'B2M',
        link: '',
        image: b2m,
        description: 'b2m',
    }, {
        name: 'Alfonzo Banzey',
        link: '',
        image: banzey,
        description: 'banzey',
    }, {
        name: 'Luga',
        link: 'https://lugalanguesafricaines.com/',
        image: luga,
        description: 'luga',
    }, {
        name: 'culturepedia',
        link: '',
        image: culturepedia,
        description: 'culturepedia',
    }, {
        name: 'Ross Bag',
        link: '',
        image: sogbu,
        description: 'sogbu',
    }, {
        name: 'Muntu Warriors',
        link: '',
        image: muntu,
        description: 'muntu',
    },
];

function Partners() {
    const { t } = useTranslation(['partners']);
    return <div>
        <div className="Partner-Holder">
            {partnersItem.map((it, key) => {
                return <div key={'Partner' + key} className="Partner-Item">
                    <div className="Partner-Item-Img-Holder">
                        <img className="Partner-Item-Img" src={it.image} alt="." />
                    </div>
                    <div className="Partner-Item-Body">
                        <div className="Partner-Item-Title">{it.name}</div>
                        <div>
                            <div className="Partner-Item-Link">{it.link}</div>
                            <p className="Partner-Item-Description">{t('partners.' + it.description)}</p>
                        </div>
                    </div>

                </div>;
            })}
        </div>
    </div>;
}
export default Partners;
