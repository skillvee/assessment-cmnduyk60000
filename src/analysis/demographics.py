import pandas as pd
import numpy as np

def analyze_msi_by_demographic(df):
    """
    Analyzes MSI drop-off across age groups.
    Amara mentioned 18-24 NA segment is showing high TTS but low MSI.
    """
    # df contains columns: [age_bucket, region, msi_score, time_spent]
    
    summary = df.groupby(['age_bucket', 'region']).agg({
        'msi_score': 'mean',
        'time_spent': 'mean'
    })
    
    # TODO: Calculate the 'Zombie Scrolling Index' (Time Spent / MSI)
    # TODO: Filter for 18-24 North America to confirm Amara's hypothesis
    
    return summary

if __name__ == "__main__":
    # Mock data for local testing
    print("Running demographic diagnostic...")