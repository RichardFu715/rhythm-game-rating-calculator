import {useState} from "react";
import Switch from "../components/switch.tsx"

import CheckOutlined from '@mui/icons-material/CheckOutlined';
import CloseOutlined from '@mui/icons-material/CloseOutlined';
import RemoveOutlined from '@mui/icons-material/RemoveOutlined';

function findSingleDXRating (internalLevel: number, achievement: number, allPerfect: boolean = false): number {
    const ratingFactor: Record<string, number>[] = [
        {min_achievement: 100.5000, factor: 0.224},
        {min_achievement: 100.4999, factor: 0.222},
        {min_achievement: 100.0000, factor: 0.216},
        {min_achievement: 99.9999, factor: 0.214},
        {min_achievement: 99.5000, factor: 0.211},
        {min_achievement: 99.0000, factor: 0.208},
        {min_achievement: 98.9999, factor: 0.206},
        {min_achievement: 98.0000, factor: 0.203},
        {min_achievement: 97.0000, factor: 0.200},
        {min_achievement: 96.9999, factor: 0.176},
        {min_achievement: 94.0000, factor: 0.168},
        {min_achievement: 90.0000, factor: 0.152},
        {min_achievement: 80.0000, factor: 0.136},
        {min_achievement: 79.9999, factor: 0.128},
        {min_achievement: 75.0000, factor: 0.120},
        {min_achievement: 70.0000, factor: 0.112},
        {min_achievement: 60.0000, factor: 0.096},
        {min_achievement: 50.0000, factor: 0.080},
        {min_achievement: 0.0000, factor: 0.016}
    ]
    let allPerfectBonus: number = (allPerfect && achievement >= 100.5000 || achievement >= 101.0000 ? 1 : 0)
    for (let i = 0; i < ratingFactor.length; i++) {
        if (achievement >= ratingFactor[i].min_achievement) {
            return Math.min(achievement, 100.5000) * ratingFactor[i].factor * internalLevel + allPerfectBonus;
        }
    }
    return 0.0;
}

function AllPerfectMessage({allPerfectBonus, achievement}:{allPerfectBonus: boolean, achievement: number}) {
    if (achievement == 101.0000) {
        return (
            <span className="accent" style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: "center",
                gap: "8px"
            }}>
                <CheckOutlined />
                <text>All Perfect +</text>
            </span>
        )
    }
    if (allPerfectBonus && achievement >= 100.5000) {
        return (
            <span className="accent" style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: "center",
                gap: "8px"
            }}>
                <CheckOutlined />
                <text>Applied</text>
            </span>
        )
    }
    if (allPerfectBonus && achievement < 100.5000) {
        return (
            <span className="secondary" style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: "center",
                gap: "8px"
            }}>
                <CloseOutlined />
                <text>Not possible</text>
            </span>
        )
    }
    return (
        <span className="secondary" style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: "center",
            gap: "8px"
        }}>
            <RemoveOutlined />
            <text>Not applied</text>
        </span>
    )
}

export default function MaimaiDX () {
    const [trackDataStr, setTrackDataStr] = useState(
        {internalLevel: "13.0", achievement: "100.0000"}
    );
    const [trackDataNum, setTrackDataNum] = useState(
        {internalLevel: 13.0, achievement: 100.0}
    );
    const [lastValidStr, setLastValidStr] = useState(
        {internalLevel: "13.0", achievement: "100.0000"}
    );
    const [allPerfectBonus, setAllPerfectBonus] = useState(false);

    const handleInternalLevel = (e: { target: { value: any; }; }) => {
        setTrackDataStr({...trackDataStr, internalLevel: e.target.value})
    };
    const handleAchievement = (e: { target: { value: any; }; }) => {
        setTrackDataStr({...trackDataStr, achievement: e.target.value});
    };
    const handleAllPerfectBonus = (e: boolean) => {
        setAllPerfectBonus(e);
        let SingleDXRatingResult = findSingleDXRating(trackDataNum.internalLevel, trackDataNum.achievement, e);
        setTrackResult({...trackResult, SingleDXRating: SingleDXRatingResult});
    }
    const [trackResult, setTrackResult] = useState(
        {SingleDXRating: 280.8}
    )

    const validateInternalLevel = (e: { target: { value: string; }; }) => {
        let inputStr: string = e.target.value;
        let inputNum: number = Number.parseFloat(inputStr);
        const lowerBound = 0.0;
        const upperBound = 15.0;

        if (!isNaN(inputNum)) {
            inputNum = Math.max(Math.min(Number.parseFloat(inputNum.toFixed(1)), upperBound), lowerBound);
            inputStr = inputNum.toFixed(1);

            setTrackDataStr({...trackDataStr, internalLevel: inputStr});
            setTrackDataNum({...trackDataNum, internalLevel: inputNum});
            setLastValidStr({...lastValidStr, internalLevel: inputStr});
        } else {
            inputNum = trackDataNum.internalLevel;
            setTrackDataStr({...trackDataStr, internalLevel: lastValidStr.internalLevel});
        }

        let SingleDXRatingResult = findSingleDXRating(inputNum, trackDataNum.achievement, allPerfectBonus);
        setTrackResult({...trackResult, SingleDXRating: SingleDXRatingResult});
    }

    const validateAchievement = (e: { target: { value: string; }; }) => {
        let inputStr: string = e.target.value;
        let inputNum: number = Number.parseFloat(inputStr);
        const lowerBound = 0.0;
        const upperBound = 101.0;

        if (!isNaN(inputNum)) {
            inputNum = Math.max(Math.min(Number.parseFloat(inputNum.toFixed(4)), upperBound), lowerBound);
            inputStr = inputNum.toFixed(4);

            setTrackDataStr({...trackDataStr, achievement: inputStr});
            setTrackDataNum({...trackDataNum, achievement: inputNum});
            setLastValidStr({...lastValidStr, achievement: inputStr});
        } else {
            inputNum = trackDataNum.achievement;
            setTrackDataStr({...trackDataStr, achievement: lastValidStr.achievement});
        }

        let SingleDXRatingResult = findSingleDXRating(trackDataNum.internalLevel, inputNum, allPerfectBonus);
        setTrackResult({...trackResult, SingleDXRating: SingleDXRatingResult});
    }

    return (
        <div className="cozy_card_container">
            <div className="cozy_card">
                <p className="cozy_card_title">Input</p>

                <div className="display_card_container">
                    <div className="display_card">
                        <label htmlFor="internalLevel" className="label_text">Internal Level</label>
                        <input id="internalLevel" value={trackDataStr.internalLevel} onChange={handleInternalLevel} onBlur={validateInternalLevel} />
                    </div>
                    <div className="display_card">
                        <label htmlFor="achievement" className="label_text">% Achievement</label>
                        <input id="achievement" value={trackDataStr.achievement} onChange={handleAchievement} onBlur={validateAchievement} />
                    </div>
                    <div className="display_card">
                        <text className="label_text secondary">All Perfect bonus</text>
                        <Switch label="Apply if possible" checked={allPerfectBonus} onToggle={handleAllPerfectBonus} />
                    </div>
                </div>
            </div>

            <div className="cozy_card">
                <div className="display_card_container">
                    <div className="display_card">
                        <p className="secondary label_text">Single Track DX Rating</p>

                        <p className="display_num">{Math.floor(trackResult.SingleDXRating)}</p>
                    </div>

                    <div className="display_card">
                        <p className="secondary label_text">Projected Total DX Rating</p>

                        <p className="display_num">{Math.floor(trackResult.SingleDXRating * 50)}</p>
                    </div>

                    <div className="display_card">
                        <p className="secondary label_text">All Perfect bonus</p>

                        <div style={{padding:'4px 0'}}>
                            <AllPerfectMessage
                                allPerfectBonus={allPerfectBonus}
                                achievement={trackDataNum.achievement}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}