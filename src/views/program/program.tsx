import { useTranslation } from 'react-i18next';
import './program.css';
import programmation3 from './program1.png';
import programmation2 from './program2.png';
import programmation1 from './program3.png';

import menuFr from './Menu_fr.png';
import menuEn from './Menu_eng.png';
import programFr from './programme_fr.png';
import programEn from './Programme_eng.png';
import { i18n } from '../../i18n/i18n';
import { useEffect, useState } from 'react';

function Program() {
    const { t } = useTranslation(['program']);

    const [pg, setPg] = useState<string>();
    const [mn, setMn] = useState<string>();

    useEffect(() => {
        const lng = i18n.language;
        if (lng == 'en') {
            setPg(programEn);
            setMn(menuEn);
        } else {
            setPg(programFr);
            setMn(menuFr);
        }
    }, [i18n.language]);
    return <div className='background-holder'>
        <div className="Program-Holder">

            <div className="Program-Items">
                <div className="Program-Items SubHolder">
                    <div className="Program-Background-Holder Program-Background-1">
                        <img className='Program-Background' src={programmation1} alt="" />
                    </div>
                    <div className="Program-Item Program-Item-1">
                        <img className="Program-Item-Image" src={pg} alt="Program" />
                    </div>

                    <div className="Program-Background-Holder Program-Background-2">
                        <img className='Program-Background' src={programmation2} alt="" />
                    </div>
                    <div className="Program-Item Program-Item-2">
                        <img className="Program-Item-Image" src={mn} alt="Menu" />
                    </div>
                </div>
                <div className="Program-Background-Holder Program-Background-3">
                    <img className='Program-Background' src={programmation3} alt="" />
                </div>
            </div>
        </div>
    </div>;
}
export default Program;
