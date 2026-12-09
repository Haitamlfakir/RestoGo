import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchOrders } from "../features/orders/orderSlice";
import { fetchTables } from "../features/tables/tablesSlice";
import { getLocalDate } from "../utils/date";
import styles from "./HomePage.module.css";
import shared from "../styles/Shared.module.css";

function HomePage() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { list: orders, status: ordersStatus, error: ordersError } = useSelector((state) => state.orders);
    const { list: tables, status: tablesStatus, error: tablesError } = useSelector((state) => state.tables);

    useEffect(() => {
        dispatch(fetchOrders());
    }, [dispatch]);

    useEffect(() => {
        dispatch(fetchTables());
    }, [dispatch]);

    const today = getLocalDate();
    const openOrders = orders.filter((o) => o.statut !== "cloturee");
    const freeTables = tables.filter((t) => t.etat === "libre");
    const revenue = orders
        .filter((order) => order.statut === "cloturee" && (order.dateCloture || order.date) === today)
        .reduce((total, order) => total + (Number(order.total) || 0), 0);

    return (
        <section className={styles.home}>
            {ordersError && <p className={shared.error}>Could not load orders: {ordersError}</p>}
            {tablesError && <p className={shared.error}>Could not load tables: {tablesError}</p>}
            <header className={styles.intro}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>A RESTAURANT, IN RHYTHM</p>
                    <h1 className={styles.title}>
                        Service runs
                        <br />
                        <span>better together.</span>
                    </h1>
                    <p className={styles.description}>
                        Orders, tables and the kitchen - all moving in one clear direction.
                    </p>
                    <div className={styles.heroActions}>
                        <button
                            className={styles.heroButton}
                            onClick={() => navigate("/orders/new")}
                        >
                            Start an order <span aria-hidden="true">↗</span>
                        </button>
                    </div>
                </div>
                <div className={styles.heroVisual}>
                    <img src="/images/the-menthe.jpg" alt="Traditional Moroccan mint tea" />
                    <span className={styles.imageIndex}>01 / A TABLE WORTH SHARING</span>
                    <div className={styles.imageCaption}>
                        <span>GOOD FOOD. GOOD FLOW.</span>
                        <strong>Your service, at a glance.</strong>
                    </div>
                </div>
            </header>

            <section className={styles.overview} aria-label="Today's service overview">
                <div className={styles.sectionHeading}>
                    <div>
                        <p className={styles.sectionEyebrow}>THE LIVE PICTURE</p>
                        <h2>Today's service</h2>
                    </div>
                    <span className={styles.liveLabel}>
                        <span aria-hidden="true" />
                        OVERVIEW
                    </span>
                </div>
                <div className={styles.stats}>
                    <article className={styles.statCard}>
                        <span className={styles.statLabel}>Open orders</span>
                        <span className={styles.statNumber}>
                            {ordersStatus === "succeeded" ? openOrders.length : "—"}
                        </span>
                        <span className={styles.statFoot}>Orders in service</span>
                        <span className={styles.statIndex}>01</span>
                    </article>
                    <article className={styles.statCard}>
                        <span className={styles.statLabel}>Free tables</span>
                        <span className={styles.statNumber}>
                            {tablesStatus === "succeeded" ? (
                                <>{freeTables.length}<small> / {tables.length}</small></>
                            ) : "—"}
                        </span>
                        <span className={styles.statFoot}>Ready for guests</span>
                        <span className={styles.statIndex}>02</span>
                    </article>
                    <article className={styles.statCard}>
                        <span className={styles.statLabel}>Today's revenue</span>
                        <span className={styles.statNumber}>
                            {ordersStatus === "succeeded" ? <>{revenue}<small> DH</small></> : "—"}
                        </span>
                        <span className={styles.statFoot}>Today's running total</span>
                        <span className={styles.statIndex}>03</span>
                    </article>
                </div>
            </section>

            <section className={styles.quickActions} aria-label="Quick links">
                <div className={styles.actionHeading}>
                    <p className={styles.sectionEyebrow}>KEEP THINGS MOVING</p>
                    <h2>Go to work</h2>
                </div>
                <button className={styles.actionCard} onClick={() => navigate("/orders")}>
                    <span className={styles.actionIndex}>01</span>
                    <span className={styles.actionText}>
                        <strong>Manage orders</strong>
                        <small>See what's on the floor</small>
                    </span>
                    <span className={styles.actionArrow} aria-hidden="true">↗</span>
                </button>
                <button className={styles.actionCard} onClick={() => navigate("/kitchen")}>
                    <span className={styles.actionIndex}>02</span>
                    <span className={styles.actionText}>
                        <strong>Kitchen queue</strong>
                        <small>Keep tickets in motion</small>
                    </span>
                    <span className={styles.actionArrow} aria-hidden="true">↗</span>
                </button>
            </section>
        </section>
    );
}

export default HomePage;