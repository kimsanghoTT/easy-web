import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import { tipsData } from "./constant";
import style from "./tips.module.css";

const Tips = () => {

    return (
        <div className={style.contents}>
            <section>
                <h2>게임 플레이 팁</h2>
                <Tabs>
                    <TabList>
                        {tipsData.map((tip) => (
                            <Tab key={tip.id}>{tip.title}</Tab>
                        ))}
                    </TabList>
                    {tipsData.map((tip) => (
                        <TabPanel key={tip.id}>
                            <h3>{tip.title}</h3>
                            <p className="text">{tip.content}</p>
                            <h4>💡 실천 팁</h4>
                            <dl>
                                {tip.tips.map((t, idx) => (
                                    <div key={idx}>
                                        <dt>{t.dt}</dt>
                                        <dd>{t.dd}</dd>
                                    </div>
                                ))}
                            </dl>
                        </TabPanel>
                    ))}
                </Tabs>
            </section>
        </div>
    );
}
export default Tips;