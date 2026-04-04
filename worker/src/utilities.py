from datetime import datetime, timezone, time

def time_is_between(begin_hour, end_hour):
    check_time = datetime.now(timezone.utc).time()
    begin_time = time(begin_hour, 0)
    end_time = time(end_hour, 0)
    if begin_time < end_time:
        return check_time >= begin_time and check_time <= end_time
    else:
        return check_time >= begin_time or check_time <= end_time