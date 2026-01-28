import { Card, CardContent, Grid, Typography } from "@mui/material"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router";
import { getActivities } from "../services/api";

const ActivityList = () => {
    const [activities, setActivities] = useState([]);
    const navigate = useNavigate();

    const fetchActivities = async () => {
        try {
            const response = await getActivities();
            setActivities(response.data);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        fetchActivities();
    }, [])

    return (
        <Grid container spacing={2}>
            {activities.map((activity) => (
                <Grid size={4} spacing={{xs: 2, md: 3}} columns={{ xs: 4, sm: 8, md: 12 }}>
                    {/* <Item> */}
                        <Card sx={{cursor: 'pointer'}} onClick={() => navigate(`/activities/${activity.id}`)}>
                            <CardContent>
                                <Typography variant='h6'>{activity.type}</Typography>
                                <Typography variant='h6'>Duration: {activity.duration}</Typography>
                                <Typography variant='h6'>Calories Burned: {activity.caloriesBurned}</Typography>
                            </CardContent>
                        </Card>
                    {/* </Item>  */}
                </Grid>
            ))}
        </Grid>
    )
}

export default ActivityList